import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k--jzabvd.css';
import '../../css/v/vkt1ndbkw.css';
import '../../css/v/vmi_1abjz.css';
import '../../css/p/pa_4e3bgz.css';
import '../../css/m/mcy1d9ynx.css';
import '../../css/m/m-iq4pk0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k--jzabvd"/><path class="vkt1ndbkw"/><path class="vmi_1abjz"/><path class="pa_4e3bgz"/><path class="mcy1d9ynx"/><path class="m-iq4pk0m"/></g>`,
		"fallback": "kineticons:gallery-filled",
	});
}

export default Component;
