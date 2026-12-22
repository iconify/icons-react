import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e2b6mgulf.css';
import '../../css/a/apx9qublv.css';
import '../../css/m/mgc3s0b1v.css';
import '../../css/w/weve-_bzp.css';
import '../../css/d/dfwtvuyfq.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e2b6mgulf"/><path class="apx9qublv"/><path class="mgc3s0b1v"/><path class="weve-_bzp"/><path class="dfwtvuyfq"/>`,
		"fallback": "devicon:kyverno",
	});
}

export default Component;
