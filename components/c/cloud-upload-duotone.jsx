import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k-3ng_syv.css';
import '../../css/e/e7fjltb5i.css';
import '../../css/a/a523h9bda.css';
import '../../css/s/shsqszbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k-3ng_syv"/><path class="e7fjltb5i"/><path class="a523h9bda"/><path class="shsqszbcc"/></g>`,
		"fallback": "kineticons:cloud-upload-duotone",
	});
}

export default Component;
