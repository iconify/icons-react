import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u2-fx8bsj.css';
import '../../css/k/kmlauc-2m.css';
import '../../css/d/d2mfz2b6o.css';
import '../../css/e/emzr9bb3r.css';
import '../../css/h/h8zb8r1ko.css';
import '../../css/e/eof8u5bqi.css';
import '../../css/v/vcs878w8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u2-fx8bsj"/><path class="kmlauc-2m"/><path class="d2mfz2b6o"/><path class="emzr9bb3r"/><path class="h8zb8r1ko"/><path class="eof8u5bqi"/><path class="vcs878w8g"/></g>`,
		"fallback": "biskit:timeline",
	});
}

export default Component;
