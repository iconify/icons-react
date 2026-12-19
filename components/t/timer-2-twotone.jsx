import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/togecyd6e.css';
import '../../css/w/wu38ahk4p.css';
import '../../css/c/c8dx89btv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="togecyd6e"/><path class="wu38ahk4p"/><path class="c8dx89btv"/></g>`,
		"fallback": "fmicon:timer-2-twotone",
	});
}

export default Component;
