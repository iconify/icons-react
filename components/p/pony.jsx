import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wqvv5acwm.css';
import '../../css/c/cfdifqbqw.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wqvv5acwm"/><path class="cfdifqbqw"/>`,
		"fallback": "devicon:pony",
	});
}

export default Component;
