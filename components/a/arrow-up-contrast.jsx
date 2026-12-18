import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/obk7f947d.css';
import '../../css/l/lkgy5jbrd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="obk7f947d"/><path class="lkgy5jbrd"/>`,
		"fallback": "pikaicons:arrow-up-contrast",
	});
}

export default Component;
