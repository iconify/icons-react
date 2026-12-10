import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.jwy6clbnx {
  fill: currentColor;
  d: path("M16.75 3.5A3.25 3.25 0 0 1 20 6.75v12A3.25 3.25 0 0 1 16.75 22h-8a3.25 3.25 0 0 1-3.25-3.25v-12A3.25 3.25 0 0 1 8.75 3.5zM8.44 20.47q.15.03.31.03h8a1.75 1.75 0 0 0 1.75-1.75v-12q-.001-.203-.046-.392zM8.75 5A1.75 1.75 0 0 0 7 6.75v12c0 .308.08.597.22.849L17.47 5.155A1.75 1.75 0 0 0 16.75 5zm4.5-4c1.492 0 2.85.568 3.872 1.5H8.75A4.25 4.25 0 0 0 4.5 6.75v12.372A5.73 5.73 0 0 1 3 15.25v-8.5A5.75 5.75 0 0 1 8.75 1z");
}
</style><path class="jwy6clbnx"/>`,
		"fallback": "fluent:rectangle-portrait-slash-multiple-24-regular",
	});
}

export default Component;
