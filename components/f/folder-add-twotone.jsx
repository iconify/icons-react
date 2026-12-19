import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/t/tg9x-ybvq.css';
import '../../css/u/uulo2fbua.css';
import '../../css/u/uyv-hbc2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><g class="q6jngzbaq"><path class="tg9x-ybvq"/><path class="uulo2fbua"/></g><path class="uyv-hbc2f"/></g>`,
		"fallback": "fmicon:folder-add-twotone",
	});
}

export default Component;
