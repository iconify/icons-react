import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b0s3b55ni.css';
import '../../css/u/uc2_-_bep.css';
import '../../css/o/oaj56ib0v.css';
import '../../css/a/a8foa3bjd.css';
import '../../css/b/bw3k20ogo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b0s3b55ni"/><path class="uc2_-_bep"/><path class="oaj56ib0v"/><path class="a8foa3bjd"/><path class="bw3k20ogo"/></g>`,
		"fallback": "fmicon:data-2-bulk",
	});
}

export default Component;
