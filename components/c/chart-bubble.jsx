import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/ptfux1bqz.css';
import '../../css/m/mb7hzzbbz.css';
import '../../css/h/h8hcgxbzu.css';
import '../../css/t/tsi161bqh.css';
import '../../css/c/czire3ble.css';
import '../../css/a/abftzfwwt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ptfux1bqz"/><path class="mb7hzzbbz wm-shine"/><path class="h8hcgxbzu wm-k"/><path class="tsi161bqh wm-a"/><path class="czire3ble"/><path class="abftzfwwt"/></g>`,
		"fallback": "withicons-kawaii:chart-bubble",
	});
}

export default Component;
