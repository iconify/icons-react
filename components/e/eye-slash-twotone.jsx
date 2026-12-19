import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwsr4uyex.css';
import '../../css/r/rwpzydb7d.css';
import '../../css/f/fj5exvu2i.css';
import '../../css/e/e7fechcjd.css';
import '../../css/a/a3rf_zesr.css';
import '../../css/m/mmb6hfb2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dwsr4uyex"/><path class="rwpzydb7d"/><path class="fj5exvu2i"/><path class="e7fechcjd"/><path class="a3rf_zesr"/><path class="mmb6hfb2v"/></g>`,
		"fallback": "fmicon:eye-slash-twotone",
	});
}

export default Component;
