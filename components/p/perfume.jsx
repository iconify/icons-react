import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vsodfwwip.css';
import '../../css/a/am3ju2bji.css';
import '../../css/z/zvuwq8dgw.css';
import '../../css/x/xt7rz4b6e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vsodfwwip"/><path class="am3ju2bji"/><path class="zvuwq8dgw"/><path class="xt7rz4b6e"/></g>`,
		"fallback": "kubai-line:perfume",
	});
}

export default Component;
