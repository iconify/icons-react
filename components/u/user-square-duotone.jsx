import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mceumfbxv.css';
import '../../css/z/zoj6814sy.css';
import '../../css/w/wq8ei8b-c.css';
import '../../css/n/n3rds_eer.css';
import '../../css/x/xs7v6bcbh.css';
import '../../css/z/zytareq8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mceumfbxv"/><path class="zoj6814sy"/><path class="wq8ei8b-c"/></g><path class="n3rds_eer"/><path class="xs7v6bcbh"/><path class="zytareq8w"/></g>`,
		"fallback": "fmicon:user-square-duotone",
	});
}

export default Component;
