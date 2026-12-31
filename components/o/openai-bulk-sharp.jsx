import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c_aymtbgp {
  fill: currentColor;
  d: path("m10 14.771l-.879-.507l-.042-.024L6.1 12.52a1 1 0 0 1-.5-.866V9.445a2.004 2.004 0 0 0-.477 3.666l1.552.896l.044.025L9 15.348Zm-5.173.478l-.704-.406A4.001 4.001 0 0 1 5.6 7.412V6.6a4 4 0 0 1 7.173-2.436l.704-.407a4 4 0 0 1 5.696 4.994l.704.406a4.001 4.001 0 0 1-1.477 7.431v.812a4 4 0 0 1-7.173 2.436l-.704.407a4 4 0 0 1-5.696-4.994m6.251 2.364l.038-.022l2.284-1.318v-1.155l-3.9 2.251a1 1 0 0 1-1 0l-1.913-1.104a2.004 2.004 0 0 0 2.936 2.246Zm1.909 1.207A2.002 2.002 0 0 0 16.4 17.4v-4.477l-1-.577v4.504c0 .357-.191.687-.5.866Zm.413-6.011v-1.617l-1.4-.809l-1.4.808v1.617l1.4.809Zm-4.8-1.155V7.15c0-.357.191-.687.5-.866l1.913-1.104A2.002 2.002 0 0 0 7.6 6.6v4.477Zm4.284-5.245L10.6 7.727v1.155l3.9-2.251a1 1 0 0 1 1 0l1.913 1.104a2.004 2.004 0 0 0-2.936-2.246l-1.555.898zm4.397 3.559L15 8.652l-1 .577l.879.507l.042.024l2.979 1.72c.309.179.5.509.5.866v2.209a2.004 2.004 0 0 0 .477-3.666l-1.552-.896z");
}
</style><path class="c_aymtbgp"/>`,
		"fallback": "coolicons:openai-bulk-sharp",
	});
}

export default Component;
