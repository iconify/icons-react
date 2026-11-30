import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zo0n-0bxn.css';
import '../../css/g/g7sft971f.css';
import '../../css/z/zf86vz5le.css';
import '../../css/j/ja18cpn4o.css';
import '../../css/v/vfz8dlpdv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zo0n-0bxn"/><path class="g7sft971f"/><path class="zf86vz5le"/><path class="ja18cpn4o"/><path class="vfz8dlpdv"/></g>`,
		"fallback": "kubai-line:battery",
	});
}

export default Component;
