# Run after `npx cap add ios`: adds the 40 alarm/notification sounds to the Xcode app target so iOS can play them.
require 'xcodeproj'
require 'fileutils'
proj = Xcodeproj::Project.open('ios/App/App.xcodeproj')
target = proj.targets.find { |t| t.name == 'App' } || proj.targets.first
group = proj.main_group.find_subpath('App', true)
Dir['resources/sounds/*.wav'].sort.each do |f|
  name = File.basename(f)
  FileUtils.cp(f, "ios/App/App/#{name}")
  next if group.files.any? { |r| r.path == name }
  ref = group.new_file(name)
  target.resources_build_phase.add_file_reference(ref, true)
end
proj.save
puts 'iOS sounds added to Xcode project'
