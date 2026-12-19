import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qq1eh--aw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qq1eh--aw"/>`,
		"fallback": "siunta:this-side-up",
	});
}

export default Component;
