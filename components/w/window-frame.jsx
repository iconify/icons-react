import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yf8ffvqxq.css';
import '../../css/j/jpo7_pb2a.css';
import '../../css/t/tkvnszbon.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yf8ffvqxq"/><path class="jpo7_pb2a"/><path class="tkvnszbon"/></g>`,
		"fallback": "kubai-line:window-frame",
	});
}

export default Component;
