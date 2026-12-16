import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sxoooq6dl.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/b/bg1gi7bsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sxoooq6dl"/><path class="qr4ochb5c wm-s"/><path class="bg1gi7bsy"/></g>`,
		"fallback": "withicons:message-circle-off-duo",
	});
}

export default Component;
