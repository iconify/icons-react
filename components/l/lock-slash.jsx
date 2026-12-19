import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wc6_v9b8s.css';
import '../../css/k/kqazvfb_u.css';
import '../../css/l/l500k9rea.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wc6_v9b8s"/><path class="kqazvfb_u"/><path class="l500k9rea"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:lock-slash",
	});
}

export default Component;
