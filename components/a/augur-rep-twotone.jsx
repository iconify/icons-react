import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/b/b4rg-ibgh.css';
import '../../css/k/kybv9vbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="ey-iqibqg"/><path class="b4rg-ibgh"/><path class="kybv9vbkz"/></g>`,
		"fallback": "fmicon:augur-rep-twotone",
	});
}

export default Component;
