import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b0s3b55ni.css';
import '../../css/u/uc2_-_bep.css';
import '../../css/o/oaj56ib0v.css';
import '../../css/h/hootr0bow.css';
import '../../css/t/t3dk5ixpg.css';
import '../../css/v/vck9n5b9x.css';
import '../../css/b/bw3k20ogo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b0s3b55ni"/><path class="uc2_-_bep"/><path class="oaj56ib0v"/><path class="hootr0bow"/><path class="t3dk5ixpg"/><path class="vck9n5b9x"/><path class="bw3k20ogo"/></g>`,
		"fallback": "fmicon:data-2",
	});
}

export default Component;
