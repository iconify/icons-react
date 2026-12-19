import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fvfuc-jrm.css';
import '../../css/n/n5eo2vr_s.css';
import '../../css/u/uhl7xgb6w.css';
import '../../css/x/xdezu8b6x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fvfuc-jrm"/><path class="n5eo2vr_s"/><path class="uhl7xgb6w"/><path class="xdezu8b6x"/></g>`,
		"fallback": "fmicon:direct-notification-broken",
	});
}

export default Component;
