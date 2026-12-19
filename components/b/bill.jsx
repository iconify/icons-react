import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/v/vf6begccg.css';
import '../../css/m/ms63jubmt.css';
import '../../css/p/pzx51acgb.css';
import '../../css/g/gju0utrqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="vf6begccg"/><path class="ms63jubmt"/><path class="pzx51acgb"/><path class="gju0utrqr"/></g>`,
		"fallback": "fmicon:bill",
	});
}

export default Component;
