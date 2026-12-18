import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lalgynafb.css';
import '../../css/n/nr18nac2m.css';
import '../../css/e/ezp54lb1f.css';
import '../../css/f/f9kn4wm0f.css';
import '../../css/i/iegsv7btl.css';
import '../../css/v/vomo7sbtq.css';
import '../../css/t/td-w4-bli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lalgynafb"/><path class="nr18nac2m"/><path class="ezp54lb1f"/><path class="f9kn4wm0f"/><path class="iegsv7btl"/><path class="vomo7sbtq"/><path class="td-w4-bli"/></g>`,
		"fallback": "biskit:barcode",
	});
}

export default Component;
