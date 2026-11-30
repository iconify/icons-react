import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wu1kwxb6y.css';
import '../../css/h/h-f8vdb8k.css';
import '../../css/e/eb8q9wbgb.css';
import '../../css/v/vmyh4gfku.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNGT5wbNA" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wu1kwxb6y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h-f8vdb8k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eb8q9wbgb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vmyh4gfku"/></g></mask><rect mask="url(#SVGNGT5wbNA)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:hard-hat-filled",
	});
}

export default Component;
