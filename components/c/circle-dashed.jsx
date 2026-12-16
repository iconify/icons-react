import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ul76g4dya.css';
import '../../css/g/gb23e2pet.css';
import '../../css/d/d9zbd3bjk.css';
import '../../css/w/wz-5kvmjl.css';
import '../../css/y/yrapaabcc.css';
import '../../css/m/mjw66_h3i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ul76g4dya wm-shadow"/><path class="gb23e2pet wm-k"/><path class="d9zbd3bjk wm-k"/><path class="wm-k wz-5kvmjl"/><path class="wm-k yrapaabcc"/><path class="mjw66_h3i wm-shine"/>`,
		"fallback": "withicons-pastel:circle-dashed",
	});
}

export default Component;
