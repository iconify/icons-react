import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/isigs5bnv.css';
import '../../css/l/lj-ohqbbc.css';
import '../../css/s/sxcgldy9x.css';
import '../../css/q/qijejohfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="isigs5bnv wm-shadow"/><path class="lj-ohqbbc wm-shadow"/><path class="sxcgldy9x"/><path class="qijejohfa"/></g>`,
		"fallback": "withicons-brutal:postcard",
	});
}

export default Component;
