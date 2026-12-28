import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/b/b60v-hp-d.css';
import '../../css/d/dl63crbvc.css';
import '../../css/i/i6pjl_bbb.css';
import '../../css/t/tn3e2ucwm.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="b60v-hp-d"/><path class="dl63crbvc"/><path class="i6pjl_bbb"/><path class="tn3e2ucwm"/>`,
		"fallback": "flag:ag-1x1",
	});
}

export default Component;
