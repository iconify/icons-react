import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z8kxp-1jn.css';
import '../../css/b/b3sgx9bff.css';
import '../../css/v/vi53v1bez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z8kxp-1jn"/><path class="b3sgx9bff"/><circle class="vi53v1bez"/></g>`,
		"fallback": "nodo:neighborhood",
	});
}

export default Component;
