import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.sne7irk9y {
  fill: currentColor;
  d: path("M14 3a3 3 0 0 1 2.995 2.823L17 6v4.379a2 2 0 0 1-.467 1.284l-.119.13l-4.621 4.621a2 2 0 0 1-1.238.578l-.176.008H6a3 3 0 0 1-2.995-2.823L3 14v-3.582q.47.08 1 .082V14a2 2 0 0 0 1.85 1.994L6 16h4v-3a3 3 0 0 1 2.823-2.995L13 10h3V6a2 2 0 0 0-1.85-1.994L14 4h-3.879a2.25 2.25 0 0 0 .114-1zm-1 8a2 2 0 0 0-1.994 1.85L11 13v2.781l.086-.074l4.621-4.621a1 1 0 0 0 .075-.085zM5.4 5.5A1.6 1.6 0 0 1 7 7.1c0 1.183-.8 2.4-3 2.4S1 8.283 1 7.1a1.6 1.6 0 0 1 1.6-1.6zm3.4 0A1.2 1.2 0 0 1 10 6.7c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 8 7.1a2.6 2.6 0 0 0-.55-1.6zM4 1a1.75 1.75 0 1 1 0 3.5A1.75 1.75 0 0 1 4 1m4 1a1.25 1.25 0 1 1 0 2.5A1.25 1.25 0 0 1 8 2");
}
</style><path class="sne7irk9y"/>`,
		"fallback": "fluent:note-people-20-regular",
	});
}

export default Component;
