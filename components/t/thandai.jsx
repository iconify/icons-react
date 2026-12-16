import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pxyw-abst.css';
import '../../css/x/xggn2lb1d.css';
import '../../css/r/rn7rv6bst.css';
import '../../css/h/h54_a1bhx.css';
import '../../css/e/evrhnijtb.css';
import '../../css/j/j41vs8bnu.css';
import '../../css/b/boyy_bcga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pxyw-abst wm-shadow"/><path class="wm-k xggn2lb1d"/><path class="rn7rv6bst wm-k"/><path class="h54_a1bhx wm-k"/><path class="evrhnijtb wm-k"/><path class="j41vs8bnu wm-a"/><path class="boyy_bcga wm-a"/>`,
		"fallback": "withicons-pastel:thandai",
	});
}

export default Component;
