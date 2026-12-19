import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/onf-l9xus.css';
import '../../css/c/c84g4pb4z.css';
import '../../css/a/a7ki6_z0h.css';
import '../../css/o/ob274dbct.css';
import '../../css/a/alru3cb5f.css';
import '../../css/j/jm9pm-sgd.css';
import '../../css/g/gdzp88buq.css';
import '../../css/y/yd5h3miov.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="onf-l9xus"/><path class="c84g4pb4z"/><path class="a7ki6_z0h"/><path class="ob274dbct"/><path class="alru3cb5f"/><path class="jm9pm-sgd"/><path class="gdzp88buq"/><path class="yd5h3miov"/></g>`,
		"fallback": "fmicon:pen-close-broken",
	});
}

export default Component;
