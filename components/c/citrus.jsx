import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/y/y-j__1btu.css';
import '../../css/x/x_46459jp.css';
import '../../css/p/p5m26asnt.css';
import '../../css/q/qtu5kjfhe.css';
import '../../css/l/luin153tt.css';
import '../../css/p/pmqugzrfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><circle class="wm-shadow y-j__1btu"/><circle class="wm-shadow x_46459jp"/><circle class="p5m26asnt wm-shadow"/><circle class="qtu5kjfhe wm-k"/><circle class="luin153tt wm-k"/><path class="pmqugzrfz wm-k"/></g>`,
		"fallback": "withicons-brutal:citrus",
	});
}

export default Component;
