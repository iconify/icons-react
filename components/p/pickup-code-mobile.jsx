import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rb1iqpbcl.css';
import '../../css/d/djsrlxbpe.css';
import '../../css/u/uugnadcby.css';
import '../../css/x/xs0k0vbpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rb1iqpbcl"/><path class="djsrlxbpe"/><rect class="uugnadcby"/><path class="xs0k0vbpv"/></g>`,
		"fallback": "siunta:pickup-code-mobile",
	});
}

export default Component;
