import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/n/n2b4zllui.css';
import '../../css/l/l-kbpzb9o.css';
import '../../css/s/s_kux380z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="n2b4zllui"/><path class="l-kbpzb9o"/><path class="s_kux380z"/></g>`,
		"fallback": "fmicon:hex-hex",
	});
}

export default Component;
