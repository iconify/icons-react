import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.j4pr3ibnl {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M40.687 21.822c-.407 5.55-6.1 9.951-11.995 9.951c-4.226 0-8.49-2.261-10.722-5.587");
}

.jxw8gbc-t {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.175 4.226c2.705 1.807 2.897 3.274.885 5.645");
}

.lgwpu9b1w {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.379 21.27v-.081c0-5.846 4.959-10.585 11.077-10.585c3.718 0 6.836 1.647 8.468 5.29c-6.498-4.87-11.46.846-11.488 5.056c-.044 6.776 8.268 12.012 13.127 7.197");
}

.rpc1pjmox {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M42.212 17.48a2.157 2.157 0 0 1-2.157 2.157a2.157 2.157 0 0 1-2.156-2.156a2.157 2.157 0 0 1 2.156-2.157a2.157 2.157 0 0 1 2.157 2.157m-21.62 11.472a11.5 11.5 0 0 0-.026 8.191c-.737-.28-1.547-.323-2.657-.154c.417 1.898 2.166 3.512 4.319 3.09c1.868 2.346 4.581 3.694 7.435 3.694c5.432 0 9.836-4.786 9.837-10.69c0-1.934-.482-3.831-1.395-5.49");
}

.s94sstbpg {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M5.788 17.214c2.572 2.41 4.079 2.309 5.937-.315M9.132 5.662c2.37.31 8.284 2.656 10.082 8.343");
}

.uar5tkb9e {
  fill: none;
  stroke: currentColor;
  stroke-dashoffset: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M35.079 23.092a1.8 1.8 0 0 1-1.8 1.8a1.8 1.8 0 0 1-1.799-1.8a1.8 1.8 0 0 1 1.8-1.8a1.8 1.8 0 0 1 1.799 1.8m-22.278 4.815c3.711.862 9.233-4.503 7.095-6.957c-2.343-2.689-7.328 3.764-7.095 6.957M5.788 9.944c.383 1.752 4.315 7.94 10.978 8.312");
}
</style><path class="rpc1pjmox"/><path class="lgwpu9b1w"/><path class="j4pr3ibnl"/><path class="uar5tkb9e"/><path class="s94sstbpg"/><path class="jxw8gbc-t"/>`,
		"fallback": "arcticons:wakeup-course-schedule",
	});
}

export default Component;
