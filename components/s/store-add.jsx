import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sg1_3rx6q.css';
import '../../css/b/bmoq_bc5i.css';
import '../../css/n/nvsog6x0g.css';
import '../../css/l/lg82ldb2m.css';
import '../../css/k/kxxhb0bfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sg1_3rx6q"/><path class="bmoq_bc5i"/><path class="nvsog6x0g"/><path class="lg82ldb2m"/><path class="kxxhb0bfp"/></g>`,
		"fallback": "biskit:store-add",
	});
}

export default Component;
