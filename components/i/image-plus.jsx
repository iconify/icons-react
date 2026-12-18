import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zzp9vnbao.css';
import '../../css/s/sozjuj7se.css';
import '../../css/t/tgic7sbbo.css';
import '../../css/x/xzic5zd6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zzp9vnbao"/><path class="sozjuj7se"/><path class="tgic7sbbo"/><path class="xzic5zd6h"/></g>`,
		"fallback": "kubai-line:image-plus",
	});
}

export default Component;
