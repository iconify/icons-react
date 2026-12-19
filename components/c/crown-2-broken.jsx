import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ouoldqbww.css';
import '../../css/u/u5u66gjqm.css';
import '../../css/f/ffwp7bb9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ouoldqbww"/><path class="u5u66gjqm"/><path class="ffwp7bb9w"/></g>`,
		"fallback": "fmicon:crown-2-broken",
	});
}

export default Component;
