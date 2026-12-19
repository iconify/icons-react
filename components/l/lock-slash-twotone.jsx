import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwsz6v-yn.css';
import '../../css/k/kqazvfb_u.css';
import '../../css/y/yydu3qbdn.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mwsz6v-yn"/><path class="kqazvfb_u"/><path class="yydu3qbdn"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:lock-slash-twotone",
	});
}

export default Component;
