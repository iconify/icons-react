import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.eyopnwbyl {
  fill: var(--svg-color--aa3931, #aa3931);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.rl2xdpuih {
  fill: var(--svg-color--aa3931, #aa3931);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21zm0 18.7H6.6V11.8h20.8zm0-14.5h-8.2l1.1-2.1h7.1z");
}

.wpw-nmwfa {
  fill: var(--svg-color--ff4438, #ff4438);
  d: path("M28.93 21.72c-1.39 1.74-2.88 3.73-5.87 3.73c-2.67 0-3.67-2.36-3.73-4.27a3.6 3.6 0 0 0 3.51 2.19c3.42-.1 5.78-3.21 5.78-6.03c0-3.37-2.52-5.81-6.89-5.81c-3.12 0-7 1.19-9.54 3.07c-.03 1.94 1.05 4.46 1.43 4.18c2.22-1.59 3.96-2.61 5.66-3.12c-2.52 2.8-8.54 9.31-9.28 10.46c.09 1.05 1.39 3.87 2.02 3.87q.27-.01.55-.31a84 84 0 0 0 4.62-5.64c.19 2.59 1.46 5.75 5.01 5.75c3.19 0 6.34-2.3 7.78-7.47c.16-.64-.61-1.13-1.05-.6m-3.63-4.18c0 1.63-1.61 2.43-3.07 2.43c-.79 0-1.39-.2-1.86-.48q1.29-1.97 2.67-4.14c1.65.29 2.26 1.19 2.26 2.19");
}
</style><path class="rl2xdpuih"/><path class="eyopnwbyl"/><path class="wpw-nmwfa"/>`,
		"fallback": "vscode-icons:folder-type-redis-opened",
	});
}

export default Component;
