import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r9cjmwpnb.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/a/aduzuqbhm.css';
import '../../css/b/btqvctb1d.css';
import '../../css/u/umftouben.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r9cjmwpnb"/><g class="n52mgrb1s"><path class="aduzuqbhm"/><path class="btqvctb1d"/><path class="umftouben"/></g></g>`,
		"fallback": "fmicon:atom-twotone",
	});
}

export default Component;
