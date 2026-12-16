import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lt5xwl8wq.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/e/e7o7s3bxp.css';
import '../../css/s/scgmyi7zz.css';
import '../../css/l/ly-c5l1yh.css';
import '../../css/f/fx_kd7j5c.css';
import '../../css/h/hi5z8abhe.css';
import '../../css/l/ln8qoabkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="lt5xwl8wq wm-deco"/><path class="vze4wuf6n wm-deco"/><ellipse class="e7o7s3bxp wm-k"/><ellipse class="scgmyi7zz wm-k"/><circle class="ly-c5l1yh wm-k"/><path class="fx_kd7j5c wm-k"/><path class="hi5z8abhe wm-a"/><circle class="ln8qoabkf wm-k"/></g>`,
		"fallback": "withicons:ant-blueprint",
	});
}

export default Component;
