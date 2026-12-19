import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sofkeibcr.css';
import '../../css/x/x5pkyrb8x.css';
import '../../css/f/fj2k8cc3y.css';
import '../../css/j/jzkbnaceu.css';
import '../../css/b/bac-qnlcf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sofkeibcr"/><path class="x5pkyrb8x"/><path class="fj2k8cc3y"/><path class="jzkbnaceu"/><path class="bac-qnlcf"/></g>`,
		"fallback": "fmicon:security-card-broken",
	});
}

export default Component;
