import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kgboqa7fa.css';
import '../../css/m/mmcf9bcmp.css';
import '../../css/l/lxzgs7e4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kgboqa7fa"/><path class="mmcf9bcmp"/><path class="lxzgs7e4n"/></g>`,
		"fallback": "fmicon:creative-commons",
	});
}

export default Component;
