import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/s/s7656yb4t.css';
import '../../css/l/lnyrkgb6r.css';
import '../../css/o/o6_3fm8zu.css';
import '../../css/d/dchx5objh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG4cLVzcXH" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/></mask></defs><g mask="url(#SVG4cLVzcXH)"><path class="s7656yb4t"/></g><g mask="url(#SVG4cLVzcXH)"><path class="lnyrkgb6r"/></g><g mask="url(#SVG4cLVzcXH)"><path class="o6_3fm8zu"/></g><g mask="url(#SVG4cLVzcXH)"><path class="dchx5objh"/></g></g>`,
		"fallback": "kubai-line:scan-text",
	});
}

export default Component;
