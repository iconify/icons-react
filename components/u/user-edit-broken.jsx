import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/faq01y-jw.css';
import '../../css/v/vdcnohbxs.css';
import '../../css/z/zvigwjora.css';
import '../../css/b/b0p69ac5s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="faq01y-jw"/><path class="vdcnohbxs"/><path class="zvigwjora"/><path class="b0p69ac5s"/></g>`,
		"fallback": "fmicon:user-edit-broken",
	});
}

export default Component;
