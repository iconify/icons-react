import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sykxx2b-m.css';
import '../../css/b/bwozu8bdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sykxx2b-m"/><path class="bwozu8bdd"/></g>`,
		"fallback": "fmicon:music-play-twotone",
	});
}

export default Component;
