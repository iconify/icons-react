import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v_wzracbr.css';
import '../../css/o/ol1hr0bdl.css';
import '../../css/t/tznaduiaa.css';
import '../../css/i/iiqs2_7xi.css';
import '../../css/q/qn21uclav.css';
import '../../css/a/aozpr5jui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v_wzracbr"/><path class="ol1hr0bdl"/><path class="tznaduiaa"/><path class="iiqs2_7xi"/><path class="qn21uclav"/><path class="ol1hr0bdl"/><path class="aozpr5jui"/></g>`,
		"fallback": "kineticons:beer-duotone",
	});
}

export default Component;
