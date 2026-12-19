import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/j/j98mfqbwo.css';
import '../../css/b/bu-4kcbdr.css';
import '../../css/g/gqlvb5bzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="j98mfqbwo"/><path class="bu-4kcbdr"/><path class="gqlvb5bzp"/></g>`,
		"fallback": "fmicon:emoji-happy-twotone",
	});
}

export default Component;
