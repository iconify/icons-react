import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i10bpib3j.css';
import '../../css/t/tp3nphlgu.css';
import '../../css/g/gvsuejisy.css';
import '../../css/s/s61bkg_xu.css';
import '../../css/q/qfbiupb_o.css';
import '../../css/e/ea0pf1b6a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i10bpib3j"/><path class="tp3nphlgu"/><path class="gvsuejisy"/><path class="s61bkg_xu"/><path class="qfbiupb_o"/><path class="ea0pf1b6a"/></g>`,
		"fallback": "fmicon:keyboard-open-twotone",
	});
}

export default Component;
