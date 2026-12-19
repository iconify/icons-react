import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/a/akaa9xbeh.css';
import '../../css/f/fwtu_-mvn.css';
import '../../css/v/vi8b0_bok.css';
import '../../css/f/fovanxb5y.css';
import '../../css/t/tbbq2qbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="akaa9xbeh"/><path class="fwtu_-mvn"/><path class="vi8b0_bok"/><path class="fovanxb5y"/><path class="tbbq2qbjc"/></g>`,
		"fallback": "fmicon:figma-broken",
	});
}

export default Component;
