import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ndebajfdy {
  fill: currentColor;
  d: path("M6 2c.818 0 1.544.393 2 1c.456-.607 1.182-1 2-1h3.5A1.5 1.5 0 0 1 15 3.5v9a1.5 1.5 0 0 1-1.5 1.5H10a2.5 2.5 0 0 1-2-1c-.456.607-1.182 1-2 1H2.5A1.5 1.5 0 0 1 1 12.5v-9A1.5 1.5 0 0 1 2.5 2zM2.5 3a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5H6a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 6 3zM10 3a1.5 1.5 0 0 0-1.5 1.5v7A1.5 1.5 0 0 0 10 13h3.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5zM5.5 9a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm7 0a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm-7-3a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1zm7 0a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1z");
}
</style><path class="ndebajfdy"/>`,
		"fallback": "fluent:book-open-text-16-regular",
	});
}

export default Component;
