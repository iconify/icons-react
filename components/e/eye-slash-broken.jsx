import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dwsr4uyex.css';
import '../../css/v/v3qvk87wt.css';
import '../../css/t/tfyx9czhm.css';
import '../../css/j/j5m7gooyq.css';
import '../../css/i/igjlmtbae.css';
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
		"content": `<g class="hntgybcog"><path class="dwsr4uyex"/><path class="v3qvk87wt"/><path class="tfyx9czhm"/><path class="j5m7gooyq"/><path class="igjlmtbae"/><path class="a3rf_zesr"/><path class="mmb6hfb2v"/></g>`,
		"fallback": "fmicon:eye-slash-broken",
	});
}

export default Component;
