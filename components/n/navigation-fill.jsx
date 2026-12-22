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
		"content": `<style>.did-u7fld {
  fill: currentColor;
  d: path("M19.419 7.419a1.828 1.828 0 0 1 .239 3.37l-5.614 2.807c-.195.098-.35.253-.448.447l-2.807 5.615a1.828 1.828 0 0 1-3.37-.239L2.684 5.214a1.999 1.999 0 0 1 2.53-2.53Z");
}
</style><path class="did-u7fld"/>`,
		"fallback": "coolicons:navigation-fill",
	});
}

export default Component;
