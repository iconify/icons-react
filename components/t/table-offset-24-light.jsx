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
		"content": `<style>.jmbv3rb9y {
  fill: currentColor;
  d: path("M17.917 3.004A3.25 3.25 0 0 1 21 6.25v11.5l-.004.167A3.25 3.25 0 0 1 17.75 21H6.25A3.25 3.25 0 0 1 3 17.75V6.25a3.25 3.25 0 0 1 3.083-3.246L6.25 3h11.5zM4 17.75A2.25 2.25 0 0 0 6.25 20H14v-5H4zM15 20h2.75A2.25 2.25 0 0 0 20 17.75V15h-5zM4 14h5v-4H4zm6 0h10v-4H10zM6.25 4A2.25 2.25 0 0 0 4 6.25V9h10V4zM15 9h5V6.25A2.25 2.25 0 0 0 17.75 4H15z");
}
</style><path class="jmbv3rb9y"/>`,
		"fallback": "fluent:table-offset-24-light",
	});
}

export default Component;
