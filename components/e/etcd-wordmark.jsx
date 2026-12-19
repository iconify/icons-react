import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sbs_rgbhs.css';
import '../../css/n/ngw_1yxcx.css';
import '../../css/d/d9fpbgyjb.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sbs_rgbhs"/><path class="ngw_1yxcx"/><path class="d9fpbgyjb"/>`,
		"fallback": "devicon:etcd-wordmark",
	});
}

export default Component;
