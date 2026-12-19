import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nuw5eek0r.css';
import '../../css/f/f0o935g0e.css';
import '../../css/a/ae3ey-1rh.css';
import '../../css/o/or787n0db.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nuw5eek0r"/><path class="f0o935g0e"/><path class="ae3ey-1rh"/><path class="or787n0db"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:volume-slash-twotone",
	});
}

export default Component;
