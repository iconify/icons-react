import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mtv7xieye.css';
import '../../css/p/p-tmq0b7o.css';
import '../../css/m/md6am1buv.css';
import '../../css/s/srscjw9sc.css';
import '../../css/b/b_a7hpb-y.css';
import '../../css/p/pekp7lcfj.css';
import '../../css/s/s94agbc5u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="mtv7xieye"/><path class="p-tmq0b7o"/><path class="md6am1buv"/><path class="srscjw9sc"/><path class="b_a7hpb-y"/><path class="pekp7lcfj"/><path class="s94agbc5u"/></g>`,
		"fallback": "matita:barcode",
	});
}

export default Component;
